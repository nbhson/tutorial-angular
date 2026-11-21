# DAY 0: Explore

## Modules

Mục này giới thiệu 4 khái niệm nền móng của Angular — giống như tìm hiểu "bộ khung xương" trước khi vào chi tiết. Đọc để hiểu module, decorator và bootstrap là gì trước khi Day 1 bắt đầu.

`export default AppModule`: TS Module, có thể import các thứ từ bên ngoài, hoặc export các thứ từ bên trong cho nơi khác sử dụng. Ví von: AppModule giống như "cửa hàng chính" — nơi nhập hàng từ bên ngoài (import) và bày hàng ra cho khách (export).

`NgModule`: TS Decorator.

`TS Decorator`: cung cấp các metadata. Ví von: decorator giống như chiếc "thẻ đeo tên" gắn lên class — bản thân class không đổi, nhưng Angular đọc thẻ để biết nó được phép làm gì.

`bootstrapModule`: khi ứng dụng chạy sẽ khởi động module nào. Hãy tưởng tượng đây là công tắc nguồn: app bật lên thì module nào được chỉ định sẽ được "cấp điện" đầu tiên.

> **Tóm gọn 1 câu:** Day 0 giúp bạn nắm 4 khái niệm gốc: TS Module để trao đổi code, `@NgModule` là decorator gắn metadata, và `bootstrapModule` quyết định module nào được khởi động khi app chạy.
