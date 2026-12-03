"use client";

import { useEffect, useState } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
    const [assignment, setAssignment] = useState({
  id: 1, title: "NodeJS Assignment",
  description: "Create a NodeJS server with ExpressJS",
  due: "2021-10-10", completed: false, score: 0,
});
    const updateTitle = async () => {
        setAssignment(await client.updateTitle(assignment.title ?? ""));
    };
    useEffect(() => {
        client.fetchAssignment().then((a) => setAssignment(a));
    }, []);
    return (
        <div>
            <h3>Working with Objects Asynchronously</h3>
            <h4>Assignment</h4>
            <input id="wd-assignment-title-async"
                value={assignment.title ?? ""}
                className="mr-2 py-1.5"
                onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
            <button type="button" id="wd-update-assignment-title-async"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                onClick={updateTitle}>
                Update Title
            </button>
            <textarea readOnly rows={9}
                className="mt-2 block w-full max-w-md rounded border p-2 font-mono text-sm"
                value={JSON.stringify(assignment, null, 2)} />
            <hr />
        </div>
    );
}
