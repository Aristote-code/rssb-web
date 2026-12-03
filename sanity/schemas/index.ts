import { audience, helpTopic, investment, leader, newsItem, portal, publication, scheme, service, story } from "./collections";
import { figure } from "./figure";
import { localeString, localeText } from "./locale";
import { homepage, siteSettings } from "./site-settings";

export const schemaTypes = [
  localeString,
  localeText,
  siteSettings,
  homepage,
  figure,
  scheme,
  portal,
  audience,
  service,
  story,
  newsItem,
  investment,
  leader,
  publication,
  helpTopic,
];
