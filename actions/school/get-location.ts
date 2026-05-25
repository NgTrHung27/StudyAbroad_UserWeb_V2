const getLocation = async (schoolId: string) => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API}/api/schools/${schoolId}/locations`,
  );

  if (!res.ok) {
    throw new Error(`Lỗi HTTP! Trạng thái: ${res.status}`);
  }

  const contentType = res.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    throw new TypeError("Lỗi, chúng ta không nhận được JSON!");
  }

  const json = await res.json();

  // Response format: { statusCode: 200, message: "...", data: { ... } }
  if (json.statusCode >= 400 || !json.data) {
    throw new Error("Không tìm thấy thông tin địa điểm");
  }

  return json.data;
};

export default getLocation;
