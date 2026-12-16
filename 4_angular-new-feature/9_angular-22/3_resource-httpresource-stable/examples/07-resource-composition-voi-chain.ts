// Resource composition (ghép resource nối tiếp) — dùng chain() trong params để resource sau đợi resource trước; trạng thái tự lan truyền: userResource đang loading thì companyResource chưa chạy loader.
// (README mục "Flow hoạt động từng bước" — ghép resource; docs guide/signals/resource, ResourceParamsContext)

const companyResource = resource({
  params: ({ chain }) => chain(userResource)?.companyId,
  loader: ({ params: companyId }) => fetchCompany(companyId),
});
