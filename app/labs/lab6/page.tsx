import Connection from "./Connection";
import Todos from "./Todos";
import Users from "./Users";

export default function Lab6() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
  return (
    <div id="wd-lab6">
      <h2>Lab 6: Programming MongoDB with Mongoose</h2>
      <a id="wd-lab6-server-link" href={`${HTTP_SERVER}/lab6/status`}>
        Server Status
      </a>
      <Connection />
      <Todos />
      <Users />
    </div>
  );
}
