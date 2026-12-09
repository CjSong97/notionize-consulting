import { describe, expect, it } from "vitest";
import type { BlockObjectResponse } from "@notionhq/client/build/src/api-endpoints";
import { groupListItems } from "@/components/renderNotionBlocks";

function block(id: string, type: string): BlockObjectResponse {
  return { id, type, [type]: { rich_text: [] } } as unknown as BlockObjectResponse;
}

describe("groupListItems", () => {
  it("groups consecutive list items into ul/ol runs and keeps other blocks", () => {
    const blocks = [
      block("a", "paragraph"),
      block("b", "bulleted_list_item"),
      block("c", "bulleted_list_item"),
      block("d", "numbered_list_item"),
      block("e", "paragraph"),
    ];

    const result = groupListItems(blocks);

    expect(result).toHaveLength(4);
    expect(result[0]).toBe(blocks[0]);
    expect(result[1]).toMatchObject({ type: "list", ordered: false, id: "b" });
    expect((result[1] as { items: unknown[] }).items).toHaveLength(2);
    expect(result[2]).toMatchObject({ type: "list", ordered: true, id: "d" });
    expect((result[2] as { items: unknown[] }).items).toHaveLength(1);
    expect(result[3]).toBe(blocks[4]);
  });

  it("returns an empty array for empty input", () => {
    expect(groupListItems([])).toEqual([]);
  });
});
