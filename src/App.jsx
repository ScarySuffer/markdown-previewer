import React, { useState } from 'react';
import { marked } from 'marked';

// Default Markdown text as required by User Story #5
const defaultMarkdown = `# Heading 1
## Sub-heading
[A link to Google](https://www.google.com)

\`Inline code\`

\`\`\`
// A code block
function myCode() {
  return "Hello, world!";
}
\`\`\`

* List item 1
* List item 2

> A blockquote

![An image](https://picsum.photos/200/200)

**Bolded text**
`;

const MarkdownPreviewer = () => {
  const [markdown, setMarkdown] = useState(defaultMarkdown);

  const handleChange = (e) => {
    setMarkdown(e.target.value);
  };

  const getMarkdownText = () => {
    const rawMarkup = marked(markdown, { breaks: true });
    return { __html: rawMarkup };
  };

  return (
    <div className="container">
      <div className="editor-container">
        <h2>Editor</h2>
        <textarea
          id="editor"
          value={markdown}
          onChange={handleChange}
        />
      </div>
      <div className="preview-container">
        <h2>Preview</h2>
        <div
          id="preview"
          dangerouslySetInnerHTML={getMarkdownText()}
        />
      </div>
    </div>
  );
};

export default MarkdownPreviewer;