"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function PathParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div id="wd-path-parameters">
      <h3>Path Parameters</h3>
      <input
        id="wd-path-parameter-a"
        type="number"
        className="mb-2 mx-2 rounded border border-neutral-300 px-3 py-1.5"
        value={a}
        onChange={(e) => setA(e.target.value)}
      />
      <input
        id="wd-path-parameter-b"
        type="number"
        className="mb-2 mx-2 rounded border border-neutral-300 px-3 py-1.5"
        value={b}
        onChange={(e) => setB(e.target.value)}
      />
      <br/>
      <a
        id="wd-path-parameter-add"
        className="mb-2 mx-1 rounded bg-blue-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
        href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}
      >
        Add {a} + {b}
      </a>
      <a
        id="wd-path-parameter-subtract"
        className="mb-2 mx-1 rounded bg-red-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
        href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}
      >
        Subtract {a} - {b}
      </a>
      <a
        id="wd-path-parameter-multiply"
        className="mb-2 mx-1 rounded bg-green-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
        href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}
      >
        Multiply {a} x {b}
      </a>
      <a
        id="wd-path-parameter-divide"
        className="mb-2 mx-1 rounded bg-yellow-600 px-3 py-1.5 text-center text-sm font-medium text-white no-underline"
        href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}
      >
        Divide {a} / {b}
      </a>
      <hr />
    </div>
  );
}
