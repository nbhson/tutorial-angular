// ✅ dùng DOMPurify với cấu hình chặt thay vì bypass thẳng
import DOMPurify from 'dompurify';
this.html = DOMPurify.sanitize(rawServerHtml, { ALLOWED_TAGS: ['b', 'i', 'a', 'p'] });
