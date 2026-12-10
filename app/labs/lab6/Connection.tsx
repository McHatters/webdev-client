"use client";

import { useState } from "react";
import * as client from "./client";

type Status = {
    mongo: boolean;
    state: string;
    database: string;
    host: string;
    note: string;
};

export default function Connection() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [status, setStatus] = useState<Status | null>(null);
    const [errorMessage, setErrorMessage] = useState("");
    const readStatus = async () => {
        try {
            setStatus(await client.fetchStatus());
            setErrorMessage("");
        } catch (error) {
            setStatus(null);
            setErrorMessage(error instanceof Error ? error.message : "Request failed");
        }
    };
    return (
        <div id="wd-lab6-connection">
            <h3>MongoDB Connection</h3>
            <p>
                <code>NEXT_PUBLIC_HTTP_SERVER</code> = <code>{HTTP_SERVER}</code>
            </p>
            <a id="wd-lab6-status-link" className="text-blue-700 underline"
                href={`${HTTP_SERVER}/lab6/status`}>
                Lab 6 Status
            </a>
            <br />
            <button type="button" id="wd-read-connection-status"
                className="my-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                onClick={readStatus}>
                Read connection status
            </button>
            {!status && !errorMessage && <p>Click to read the connection status.</p>}
            {errorMessage && (
                <p id="wd-lab6-status-error" className="rounded bg-red-100 px-3 py-2 text-red-800">
                    {errorMessage}
                </p>
            )}
            {status && (
                <ul id="wd-lab6-status">
                    <li>Mongo connected: <b className={status.mongo ? "text-green-700" : "text-red-700"}>
                        {String(status.mongo)}</b></li>
                    <li>State: <b>{status.state}</b></li>
                    <li>Database: <b>{status.database}</b></li>
                    <li>Host: <b>{status.host}</b></li>
                    <li>Note: {status.note}</li>
                </ul>
            )}
            <hr />
        </div>
    );
}
