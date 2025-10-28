import {
  DataSource,
  EntitySubscriberInterface,
  EventSubscriber,
  InsertEvent,
} from 'typeorm';
import { MessageEntity } from '../entities/message.entity';

@EventSubscriber()
export class MessageSubscriber
  implements EntitySubscriberInterface<MessageEntity>
{
  constructor(dataSource: DataSource) {
    dataSource.subscribers.push(this);
  }

  listenTo() {
    return MessageEntity;
  }

  async afterInsert(event: InsertEvent<MessageEntity>) {
    const { room, sender, content, createdAt } = event.entity;

    if (!room || !sender) return;

    const message =
      content.length > 50 ? `${content.substring(0, 50)}...` : content;

    // 🔹 Cập nhật lastMessage, lastMessageAt, và lastReadAt cho người gửi
    await event.queryRunner.manager.query(
      `
        UPDATE chat_rooms
        SET members = (
          SELECT jsonb_agg(
            CASE
              WHEN (m->>'userId')::int = $2 THEN
                -- 🔹 Người gửi: cập nhật lastMessage, lastMessageAt, lastReadAt
                jsonb_set(
                  jsonb_set(
                    jsonb_set(m, '{lastMessage}', to_jsonb($3::text), true),
                    '{lastMessageAt}', to_jsonb($4::text), true
                  ),
                  '{lastReadAt}', to_jsonb($4::text), true
                )
              ELSE
                -- 🔹 Người khác: chỉ cập nhật lastMessage, lastMessageAt
                jsonb_set(
                  jsonb_set(m, '{lastMessage}', to_jsonb($3::text), true),
                  '{lastMessageAt}', to_jsonb($4::text), true
                )
            END
          )
          FROM jsonb_array_elements(chat_rooms.members) AS m
        )
        WHERE id = $1
      `,
      [room.id, sender.id, message, createdAt.toISOString()],
    );
  }
}
