"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CommentsSerializer {
    constructor() { }
    serialize(comments) {
        return {
            id: comments.id,
            author_name: comments.author_name,
            author_email: comments.author_email,
            content: comments.content,
        };
    }
    serializeMany(commentss) {
        return commentss.map(this.serialize);
    }
}
exports.default = CommentsSerializer;
//# sourceMappingURL=serializer.js.map