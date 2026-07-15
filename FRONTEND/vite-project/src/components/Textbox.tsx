import React, {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import Quill from "quill";
import "quill/dist/quill.snow.css";

interface EditorProps {
  readOnly: boolean;
  defaultValue: any;
  onTextChange?: (...args: any[]) => void;
  onSelectionChange?: (...args: any[]) => void;
}

function Textbox() {
  const [range, setRange] = useState<Quill.RangeStatic | null>(null);
  const [lastChange, setLastChange] = useState<any>(null);
  const [readOnly, setReadOnly] = useState(false);

  const quillRef = useRef<Quill | null>(null);

  const Delta = Quill.import("delta") as any;

  return (
    <div>
      <Editor
        ref={quillRef}
        readOnly={readOnly}
        defaultValue={
          new Delta()
            .insert("Hello")
            .insert("\n", { header: 1 })
            .insert("Some ")
            .insert("initial", { bold: true })
            .insert(" ")
            .insert("content", { underline: true })
            .insert("\n")
        }
        onSelectionChange={(range) => setRange(range)}
        onTextChange={(delta) => setLastChange(delta)}
      />

      <div className="controls">
        <label>
          Read Only{" "}
          <input
            type="checkbox"
            checked={readOnly}
            onChange={(e) => setReadOnly(e.target.checked)}
          />
        </label>

        <button
          type="button"
          onClick={() => {
            alert(quillRef.current?.getLength() ?? 0);
          }}
        >
          Get Content Length
        </button>
      </div>

      <div className="state">
        <h3>Current Range</h3>
        {range ? JSON.stringify(range) : "Empty"}
      </div>

      <div className="state">
        <h3>Last Change</h3>
        {lastChange ? JSON.stringify(lastChange.ops) : "Empty"}
      </div>
    </div>
  );
}

export default Textbox;

const Editor = forwardRef<Quill | null, EditorProps>(
  (
    {
      readOnly,
      defaultValue,
      onTextChange,
      onSelectionChange,
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement | null>(null);

    const defaultValueRef = useRef(defaultValue);
    const onTextChangeRef = useRef(onTextChange);
    const onSelectionChangeRef = useRef(onSelectionChange);

    useLayoutEffect(() => {
      onTextChangeRef.current = onTextChange;
      onSelectionChangeRef.current = onSelectionChange;
    });

    useEffect(() => {
      if (!ref || typeof ref === "function") return;

      ref.current?.enable(!readOnly);
    }, [readOnly, ref]);

    useEffect(() => {
      const container = containerRef.current;

      if (!container) return;

      const editorContainer =
        container.ownerDocument.createElement("div");

      container.appendChild(editorContainer);

      const quill = new Quill(editorContainer, {
        theme: "snow",
      });

      if (typeof ref === "function") {
        ref(quill);
      } else if (ref) {
        ref.current = quill;
      }

      if (defaultValueRef.current) {
        quill.setContents(defaultValueRef.current);
      }

      quill.on(
        Quill.events.TEXT_CHANGE,
        (...args: any[]) => {
          onTextChangeRef.current?.(...args);
        }
      );

      quill.on(
        Quill.events.SELECTION_CHANGE,
        (...args: any[]) => {
          onSelectionChangeRef.current?.(...args);
        }
      );

      return () => {
        if (typeof ref === "function") {
          ref(null);
        } else if (ref) {
          ref.current = null;
        }

        container.innerHTML = "";
      };
    }, [ref]);

    return <div ref={containerRef} />;
  }
);

Editor.displayName = "Editor";