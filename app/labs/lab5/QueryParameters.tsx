"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function QueryParameters() {
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");
    return (
        <div id="wd-path-parameters">
            <h3>Query Parameters</h3>
            <input
                id="wd-query-parameter-a"
                type="number"
                className="mb-2 mx-2 rounded border border-neutral-300 px-3 py-1.5"
                value={a}
                onChange={(e) => setA(e.target.value)}
            />
            <input
                id="wd-query-parameter-b"
                type="number"
                className="mb-2 mx-2 rounded border border-neutral-300 px-3 py-1.5"
                value={b}
                onChange={(e) => setB(e.target.value)}
            />
            <br />
            <a id="wd-query-parameter-add"
                className="mb-2 mx-1 rounded bg-blue-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
                href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
                Add {a} + {b}
            </a>
            <a
                id="wd-query-parameter-subtract"
                className="mb-2 mx-1 rounded bg-red-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
                href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
                Subtract {a} - {b}
            </a>
            <a
                id="wd-query-parameter-multiply"
                className="mb-2 mx-1 rounded bg-green-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
                href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
                Multiply {a} x {b}
            </a>
            <a
                id="wd-query-parameter-divide"
                className="mb-2 mx-1 rounded bg-yellow-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
                href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
                Divide {a} / {b}
            </a>
            <hr />
        </div>
    );
}
