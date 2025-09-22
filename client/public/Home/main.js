async function uploadCSV() {
  const input = document.getElementById("fileInput");
  if (!input.files.length) return alert("Select a file first");

  const formData = new FormData();
  formData.append("file", input.files[0]); // must match multer.single("file")

  try {
    const res = await fetch("http://localhost:3000/upload", {
      method: "POST",
      body: formData
    });
    if (res.ok) {
      alert("Upload successful!");
    } else {
      alert("Upload failed!");
    }
  } catch (err) {
    console.error("Fetch error:", err);
  }
}