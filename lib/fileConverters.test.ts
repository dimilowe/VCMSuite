import { describe, expect, it } from "vitest";
import { csvToJson, csvToXml, jsonToXml, parseCsv, splitCsv, xmlToCsv, xmlToJson } from "./fileConverters";

describe("file converters", () => {
  it("parses quoted CSV fields and escaped quotes", () => {
    expect(parseCsv('name,note\nAda,"Hello, ""world"""')).toEqual([
      { name: "Ada", note: 'Hello, "world"' },
    ]);
  });

  it("converts CSV to formatted JSON", () => {
    expect(csvToJson("name,age\nAda,36")).toContain('"name": "Ada"');
  });

  it("converts JSON to XML under the selected root", () => {
    expect(jsonToXml('{"person":{"name":"Ada"}}', "data")).toContain("<data>");
  });

  it("preserves XML attributes in JSON", () => {
    expect(xmlToJson('<person id="1"><name>Ada</name></person>')).toContain('"@_id": "1"');
  });

  it("rejects malformed XML", () => {
    expect(() => xmlToJson("<person><name>Ada</person>")).toThrow("Invalid XML");
  });

  it("rejects unsafe XML root names", () => {
    expect(() => jsonToXml("{}", "not valid")).toThrow("valid XML element name");
  });

  it("converts CSV records into repeated XML rows", () => {
    const result = csvToXml("name,age\nAda,36\nGrace,85");
    expect(result).toContain("<rows>");
    expect(result.match(/<row>/g)).toHaveLength(2);
  });

  it("converts repeated XML records into CSV", () => {
    expect(xmlToCsv("<people><person><name>Ada</name></person><person><name>Grace</name></person></people>"))
      .toBe("name\nAda\nGrace");
  });

  it("splits CSV and repeats headers in every chunk", () => {
    expect(splitCsv("name\nAda\nGrace\nLinus", 2)).toEqual(["name\nAda\nGrace", "name\nLinus"]);
  });
});
