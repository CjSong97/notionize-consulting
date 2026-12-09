// components/renderNotionBlocks.tsx

import { ReactNode } from 'react';
import { 
  BlockObjectResponse, 
  RichTextItemResponse,
  ParagraphBlockObjectResponse,
  Heading1BlockObjectResponse,
  Heading2BlockObjectResponse,
  BulletedListItemBlockObjectResponse,
  NumberedListItemBlockObjectResponse,
  ImageBlockObjectResponse
} from '@notionhq/client/build/src/api-endpoints';
import Image from 'next/image';

type BlockTypes = 
  | 'paragraph'
  | 'heading_1'
  | 'heading_2'
  | 'bulleted_list_item'
  | 'numbered_list_item'
  | 'image';

export type ListGroup = {
  type: 'list';
  ordered: boolean;
  id: string;
  items: BlockObjectResponse[];
};

export type GroupedBlock = BlockObjectResponse | ListGroup;

/**
 * Collapses runs of consecutive list items of the same kind into a single
 * list group so they can be wrapped in one <ul>/<ol>.
 */
export function groupListItems(blocks: BlockObjectResponse[]): GroupedBlock[] {
  const grouped: GroupedBlock[] = [];

  for (const block of blocks) {
    const isBulleted = block.type === 'bulleted_list_item';
    const isNumbered = block.type === 'numbered_list_item';

    if (!isBulleted && !isNumbered) {
      grouped.push(block);
      continue;
    }

    const last = grouped[grouped.length - 1];
    if (last && 'type' in last && last.type === 'list' && (last as ListGroup).ordered === isNumbered) {
      (last as ListGroup).items.push(block);
    } else {
      grouped.push({ type: 'list', ordered: isNumbered, id: block.id, items: [block] });
    }
  }

  return grouped;
}

export function renderNotionBlocks(blocks: BlockObjectResponse[]): ReactNode[] {
  return groupListItems(blocks).map((entry) => {
    if (entry.type === 'list') {
      const list = entry as ListGroup;
      const items = list.items.map(renderListItem);
      return list.ordered ? (
        <ol key={list.id}>{items}</ol>
      ) : (
        <ul key={list.id}>{items}</ul>
      );
    }

    const block = entry as BlockObjectResponse;
    const { id, type } = block;

    // Type guard to check if the block type is one we can handle
    if (!isHandledBlockType(type)) return null;

    switch (type) {
      case 'paragraph': {
        const paragraphBlock = block as ParagraphBlockObjectResponse;
        return <p key={id}>{renderRichText(paragraphBlock.paragraph.rich_text)}</p>;
      }
      case 'heading_1': {
        // The post title is the page h1, so Notion's heading 1 renders as h2.
        const headingBlock = block as Heading1BlockObjectResponse;
        return <h2 key={id}>{renderRichText(headingBlock.heading_1.rich_text)}</h2>;
      }
      case 'heading_2': {
        const headingBlock = block as Heading2BlockObjectResponse;
        return <h3 key={id}>{renderRichText(headingBlock.heading_2.rich_text)}</h3>;
      }
      case 'image': {
        const imageBlock = block as ImageBlockObjectResponse;
        const imageSource = imageBlock.image.type === 'external'
          ? imageBlock.image.external.url
          : imageBlock.image.file.url;

        return (
          <div key={id} className="not-prose relative my-8 aspect-video overflow-hidden rounded-xl border border-line bg-surface-raised">
            <Image
              src={imageSource}
              alt={imageBlock.image.caption.length > 0
                ? imageBlock.image.caption[0].plain_text
                : "Notion image"}
              fill
              sizes="(min-width: 768px) 68ch, 100vw"
              className="object-contain"
            />
          </div>
        );
      }
      default:
        return null;
    }
  });
}

function renderListItem(block: BlockObjectResponse): ReactNode {
  if (block.type === 'bulleted_list_item') {
    const bulletBlock = block as BulletedListItemBlockObjectResponse;
    return <li key={block.id}>{renderRichText(bulletBlock.bulleted_list_item.rich_text)}</li>;
  }
  const numberedBlock = block as NumberedListItemBlockObjectResponse;
  return <li key={block.id}>{renderRichText(numberedBlock.numbered_list_item.rich_text)}</li>;
}

// Helper function to render rich text
function renderRichText(richTextItems: RichTextItemResponse[]): ReactNode[] {
  return richTextItems.map((text, i) => (
    <span key={i}>{text.plain_text}</span>
  ));
}

// Type guard to check if block type is one we can handle
function isHandledBlockType(type: string): type is BlockTypes {
  return [
    'paragraph',
    'heading_1',
    'heading_2',
    'bulleted_list_item',
    'numbered_list_item',
    'image'
  ].includes(type);
}
