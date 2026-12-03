"use client"

import { useState } from "react";
import * as client from "./client";

export default function CalculatorNextWebApiClient() {
    const [a, setA] = useState(3);
    const [b, setB] = useState(5);
    const [operation, setOperation] = useState("add");
    const [data, setData] = useState<{ result?: number; error?: string }>({});

    return (
        <div id="wd-calculator">
            <h3 className="mb-3 text-xl font-bold">Calculator (Next.js Web API)</h3>
            <div className="mb-2">
                <label htmlFor="wd-calculator-a" className="mr-2">A:</label>
                <input id="wd-calculator-a" type="number" placeholder="A"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={Number.isNaN(a) ? "" : a}
                    onChange={(e) => setA(e.target.valueAsNumber)} />
            </div>
            <div className="mb-2">
                <label htmlFor="wd-calculator-b" className="mr-2">B:</label>
                <input id="wd-calculator-b" type="number" placeholder="B"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={Number.isNaN(b) ? "" : b}
                    onChange={(e) => setB(e.target.valueAsNumber)} />
            </div>
            <div className="mb-4">
                <label htmlFor="wd-calculator-operation" className="mr-2">Operation:</label>
                <select id="wd-calculator-operation"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={operation}
                    onChange={(e) => setOperation(e.target.value)}>
                    <option value="add">+</option>
                    <option value="subtract">-</option>
                    <option value="multiply">×</option>
                    <option value="divide">÷</option>
                </select>
            </div>
            <button type="button" id="wd-calculator-calculate"
                className="mb-3 rounded bg-blue-600 px-4 py-1.5 text-sm text-white"
                onClick={() =>
                    client.fetchCalculator(a, b, operation).then(setData)
                        .catch((e) => setData(e.response?.data ?? { error: e.message }))}>
                Calculate
            </button>
            {(data.error || data.result !== undefined) && (
                <p className={`mb-3 ${data.error ? "text-red-700" : ""}`}>
                    {data.error ?? data.result}
                </p>
            )}
            <hr />
        </div>
    )
}