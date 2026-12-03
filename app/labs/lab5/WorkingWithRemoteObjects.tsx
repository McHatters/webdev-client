"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

export default function WorkingWithRemoteObjects() {
    const [assignment, setAssignment] = useState({
        id: 1, title: "NodeJS Assignment",
        description: "Create a NodeJS server with ExpressJS",
        due: "2021-10-10", completed: false, score: 0,
    });
    const [module, setModule] = useState({
        id: "M101", name: "Introduction to Node.js",
        description: "Learn Express HTTP routes",
        course: "CS5610",
    });
    return (
        <div>
            <h3>Working With Objects</h3>
            <h4>Retrieving Objects</h4>
            <a id="wd-retrieve-assignments"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${HTTP_SERVER}/lab5/assignment`}>
                Get Assignment
            </a>
            <h4>Retrieving Properties</h4>
            <a id="wd-retrieve-assignment-title"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                href={`${HTTP_SERVER}/lab5/assignment/title`}>
                Get Title
            </a>
            <h4>Modifying Properties</h4>
            <div>
                <a id="wd-update-assignment-title"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}>
                    Update Title
                </a>
                <input id="wd-assignment-title" value={assignment.title}
                    className="mx-2 py-1.5"
                    onChange={(e) => setAssignment({ ...assignment, title: e.target.value })} />
            </div>
            <br />

            <div>
                <a id="wd-update-assignment-score"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>
                    Update Score
                </a>
                <input id="wd-assignment-score" type="number" value={assignment.score}
                    className="mx-2 py-1.5"
                    onChange={(e) => setAssignment({ ...assignment, score: e.target.valueAsNumber || 0 })} />
            </div>
            <br />

            <div>
                <a id="wd-update-assignment-completed"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}>
                    Update Completed
                </a>
                <input id="wd-assignment-completed"
                    type="checkbox"
                    checked={assignment.completed}
                    className="mx-2 py-1.5"
                    onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })} />
                <label htmlFor="wd-assignment-completed">Completed</label>
            </div>
            <br />

            <h4>Module (On Your Own)</h4>
            <div>
                <a id="wd-retrieve-module"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={MODULE_API_URL}>
                    Get Module
                </a>
                <a id="wd-retrieve-module-name"
                    className="ml-2 rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${MODULE_API_URL}/name`}>
                    Get Module Name
                </a>
            </div>
            <br/>
            <div>
                <a id="wd-update-module-name"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${MODULE_API_URL}/name/${module.name}`}>
                    Update Module Name
                </a>
                <input id="wd-module-name" value={module.name}
                    className="mx-2 py-1.5"
                    onChange={(e) => setModule({ ...module, name: e.target.value })} />
            </div>
            <br />

            <div>
                <a id="wd-update-module-description"
                    className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
                    href={`${MODULE_API_URL}/description/${module.description}`}>
                    Update Module Description
                </a>
                <input id="wd-module-description" value={module.description}
                    className="mx-2 py-1.5"
                    onChange={(e) => setModule({ ...module, description: e.target.value })} />
            </div>

        </div>
    )
}