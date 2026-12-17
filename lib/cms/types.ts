/**
 * Shapes shared by the CMS editor (browser) and the content registry (server).
 * A page's editable content is described by a list of fields; the admin form is built from them.
 */

export type FieldType =
  | "text" // one line
  | "textarea" // a few plain lines
  | "rich" // paragraphs with **bold**, [links](/path) and "- " lists
  | "image" // picked from the media library or uploaded
  | "toggle" // on / off
  | "strings" // a list of short lines
  | "list" // a list of items, each with its own fields
  | "group"; // a box of fields

export type Field = {
  key: string;
  label: string;
  type: FieldType;
  /** One plain sentence under the field: what it is and where it shows. */
  help?: string;
  /** For "list": the sub-fields of each item, and which one names the item in the editor. */
  fields?: Field[];
  itemLabel?: string;
  titleKey?: string;
  /** For "list" and "strings": the add / remove buttons are hidden when the page layout needs a fixed number. */
  fixed?: boolean;
  rows?: number;
};

export type DocGroup = "Main pages" | "Service categories" | "Services" | "Industry pages" | "Legal pages" | "Whole website";

export type DocSummary = {
  key: string;
  title: string;
  group: DocGroup;
  /** Page to open on the website, if the content belongs to one page. */
  path?: string;
  help: string;
};

export type DocDetail = DocSummary & {
  fields: Field[];
  value: unknown;
  defaults: unknown;
  custom: boolean;
  updatedAt?: string;
};
