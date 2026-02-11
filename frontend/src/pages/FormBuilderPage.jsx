import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, useNavigate, useBlocker } from "react-router-dom";
import { Button, Space, message, Modal, Spin } from "antd";
import { ArrowLeftOutlined, SaveOutlined, EyeOutlined } from "@ant-design/icons";
import { formsApi } from "../services/api";
import "@bpmn-io/form-js-editor/dist/assets/form-js-editor.css";
import "@bpmn-io/form-js-editor/dist/assets/dragula.css";
import "@bpmn-io/form-js-editor/dist/assets/properties-panel.css";
import "@bpmn-io/form-js-viewer/dist/assets/form-js.css";
import "./FormBuilderPage.css";

export default function FormBuilderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [dirty, setDirty] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const editorRef = useRef(null);
  const editorContainerRef = useRef(null);
  const previewFormRef = useRef(null);

  const blocker = useBlocker(dirty);

  useEffect(() => {
    if (blocker.state === "blocked") {
      Modal.confirm({
        title: "Unsaved Changes",
        content: "You have unsaved changes. Leave without saving?",
        okText: "Leave",
        okType: "danger",
        cancelText: "Stay",
        onOk: () => blocker.proceed(),
        onCancel: () => blocker.reset(),
      });
    }
  }, [blocker]);

  useEffect(() => {
    (async () => {
      try {
        const data = await formsApi.getForm(id);
        setFormData(data);
      } catch {
        message.error("Failed to load form");
        navigate("/forms");
      }
      setLoading(false);
    })();
  }, [id, navigate]);

  useEffect(() => {
    if (!formData || !editorContainerRef.current) return;
    let editor = null;

    (async () => {
      const { FormEditor } = await import("@bpmn-io/form-js-editor");
      editor = new FormEditor({ container: editorContainerRef.current });
      const schema = formData.schema && Object.keys(formData.schema).length > 0
        ? formData.schema
        : { type: "default", components: [] };
      await editor.importSchema(schema);
      editor.on("changed", () => setDirty(true));
      editorRef.current = editor;
    })();

    return () => {
      if (editor) editor.destroy();
      editorRef.current = null;
    };
  }, [formData]);

  const handleSave = useCallback(async () => {
    if (!editorRef.current) return;
    try {
      const schema = editorRef.current.getSchema();
      await formsApi.updateForm(id, { schema });
      setDirty(false);
      message.success("Saved");
    } catch {
      message.error("Save failed");
    }
  }, [id]);

  const [previewSchema, setPreviewSchema] = useState(null);

  const handlePreview = useCallback(() => {
    if (!editorRef.current) return;
    setPreviewSchema(editorRef.current.getSchema());
    setPreviewOpen(true);
  }, []);

  const handleClosePreview = useCallback(() => {
    setPreviewOpen(false);
    setPreviewSchema(null);
    if (previewFormRef.current) {
      previewFormRef.current.destroy();
      previewFormRef.current = null;
    }
  }, []);

  const previewMountRef = useCallback((node) => {
    if (!node || !previewSchema) return;
    (async () => {
      const { Form } = await import("@bpmn-io/form-js-viewer");
      const viewer = new Form({ container: node });
      await viewer.importSchema(previewSchema);
      previewFormRef.current = viewer;
    })();
  }, [previewSchema]);

  const handleBack = useCallback(() => {
    navigate("/forms");
  }, [navigate]);

  if (loading) {
    return <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}><Spin size="large" /></div>;
  }

  return (
    <div className="form-builder-page">
      <div className="form-builder-toolbar">
        <Button icon={<ArrowLeftOutlined />} onClick={handleBack}>Back</Button>
        <span className="form-name">{formData?.name || "Form Builder"}</span>
        <Space>
          <Button icon={<EyeOutlined />} onClick={handlePreview}>Preview</Button>
          <Button icon={<SaveOutlined />} type="primary" danger={dirty} onClick={handleSave}>Save</Button>
        </Space>
      </div>
      <div className="form-builder-canvas" ref={editorContainerRef} />
      <Modal
        title="Form Preview"
        open={previewOpen}
        onCancel={handleClosePreview}
        footer={null}
        width={800}
        className="form-preview-modal"
        destroyOnClose
      >
        <div ref={previewMountRef} style={{ minHeight: 200 }} />
      </Modal>
    </div>
  );
}
