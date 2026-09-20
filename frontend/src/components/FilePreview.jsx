function FilePreview({ fileName, originalName, onClose }) {
  const fileUrl = `http://localhost:5000/uploads/${fileName}`;

  const isPDF = fileName?.endsWith(".pdf");
  const isImage = fileName?.match(/\.(jpg|jpeg|png)$/);

  return (
    <div className="preview-overlay">
      <div className="preview-box">

        <div className="preview-header">
          <h3>{originalName}</h3>
          <button onClick={onClose}>✖</button>
        </div>

        <div className="preview-content">
          {isPDF && (
            <iframe
              src={fileUrl}
              title="PDF Preview"
              width="100%"
              height="500px"
            />
          )}

          {isImage && (
            <img src={fileUrl} alt="preview" />
          )}

          {!isPDF && !isImage && (
            <p>Preview not supported. Download file instead.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default FilePreview;