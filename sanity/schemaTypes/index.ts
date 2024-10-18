import { type SchemaTypeDefinition } from "sanity";
import game from "./game";
import header from "./header";
import feature from "./feature";
import blockContent from "./blockContent";
import footer from "./footer";
import whatsUpNumber from "./whatsUpNumber";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [game, header, feature, footer, blockContent, whatsUpNumber],
};
