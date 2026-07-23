import { useEffect } from "react";
import {
    $getRoot,
    $createParagraphNode,
    $createTextNode,
} from "lexical";

import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";

const theme = {};

function onError(error: Error) {
    console.error(error);
}

type EditorProps = {
    data: string;
    setData: React.Dispatch<React.SetStateAction<string>>;
};

function SyncEditor({ data }: { data: string }) {
    const [editor] = useLexicalComposerContext();

    useEffect(() => {
        editor.update(() => {
            const root = $getRoot();

            // Prevent infinite loop
            if (root.getTextContent() === data) return;

            root.clear();

            const paragraph = $createParagraphNode();
            paragraph.append($createTextNode(data));

            root.append(paragraph);
        });
    }, [data, editor]);

    return null;
}

export function Editor({ data, setData }: EditorProps) {
    const initialConfig = {
        namespace: "MyEditor",
        theme,
        onError,
    };

    const handleChange = (editorState: any) => {
        editorState.read(() => {
            setData($getRoot().getTextContent());
        });
    };

    return (
        <LexicalComposer initialConfig={initialConfig}>
            <RichTextPlugin
                contentEditable={<ContentEditable className="editor-input" />}
                placeholder={<div>Enter some text...</div>}
                ErrorBoundary={LexicalErrorBoundary}
            />

            <AutoFocusPlugin />

            <OnChangePlugin onChange={handleChange} />

            {/* Automatically updates editor whenever data changes */}
            <SyncEditor data={data} />
        </LexicalComposer>
    );
}