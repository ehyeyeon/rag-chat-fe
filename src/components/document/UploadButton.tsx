"use client";

export default function UploadButton() {
  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log("change");
    const file = event.target.files?.[0];

    console.log("onChange 실행", file);

    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file", file);

      await fetch("http://192.168.0.143:8080/api/documents", {
        method: "POST",
        body: formData,
      });
    } finally {
      event.target.value = "";
    }
  };

  return (
    <>
      <label
        htmlFor="pdf-upload"
        className="block cursor-pointer rounded-lg bg-blue-600 py-3 text-center text-white hover:bg-blue-700"
      >
        + 문서 업로드
      </label>

      <input
        id="pdf-upload"
        type="file"
        accept="application/pdf"
        style={{ position: "absolute", left: "-9999px" }}
        onChange={handleChange}
      />
    </>
  );
}
