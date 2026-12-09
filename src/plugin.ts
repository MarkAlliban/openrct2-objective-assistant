import { startup } from "./startup";
import { API_VERSION_MINIMUM, TITLE } from "./constants";

registerPlugin({
  name: TITLE,
  version: "1.0",
  authors: ["Mark Alliban"],
  type: "local",
  licence: "MIT",
  targetApiVersion: API_VERSION_MINIMUM,
  minApiVersion: API_VERSION_MINIMUM,
  main: startup,
});
