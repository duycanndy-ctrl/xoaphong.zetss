async function removeBg() {
  const fileInput = document.getElementById("upload");
  const original = document.getElementById("original");
  const result = document.getElementById("result");
  const download = document.getElementById("download");

  if (!fileInput.files.length) {
    alert("Hãy chọn ảnh!");
    return;
  }

  const file = fileInput.files[0];
  original.src = URL.createObjectURL(file);

  const formData = new FormData();
  formData.append("image_file", file);
  formData.append("size", "auto");

  try {
    const response = await fetch("https://api.remove.bg/v1.0/removebg", {
      method: "POST",
      headers: {
        "X-Api-Key": "n9kFEpnH7gRqe9MmmyTqYw3i"  // ✅ Khóa API của bạn
      },
      body: formData
    });

    if (!response.ok) throw new Error("Lỗi xoá phông!");

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    result.src = url;
    download.href = url;

  } catch (error) {
    alert("Có lỗi xảy ra: " + error.message);
  }
}
