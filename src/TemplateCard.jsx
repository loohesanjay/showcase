import { useState } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

function TemplateCard({ template }) {
  const [modalIsOpen, setModalIsOpen] = useState(false);

  return (
    <div className="template-card">
      <img
        src={template.image}
        alt={template.name}
        onClick={() => setModalIsOpen(true)}
      />

      <h3>{template.name}</h3>

      <a href={template.file} download>
        <button>Download</button>
      </a>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        className="ReactModal__Content"
        overlayClassName="ReactModal__Overlay"
      >
        <h2>{template.name}</h2>
        <img src={template.image} alt={template.name} />
        <button onClick={() => setModalIsOpen(false)}>Close</button>
      </Modal>
    </div>
  );
}

export default TemplateCard;
