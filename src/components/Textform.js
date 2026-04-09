import React, { useState } from 'react';

export default function Textform(props) {
  const [text, setText] = useState('');

  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert('Converted to uppercase', 'success');
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
    props.showAlert('Converted to lowercase', 'success');
  };

  const handleClearClick = () => {
    setText('');
    props.showAlert('Text cleared', 'success');
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  const handleCopy = () => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    props.showAlert('Copied to clipboard', 'success');
  };

  const handleExtraSpaces = () => {
    const newText = text.split(/\s+/).join(' ').trim();
    setText(newText);
    props.showAlert('Extra spaces removed', 'success');
  };

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const charCount = text.length;
  const readTime = (0.008 * wordCount).toFixed(1);

  return (
    <>
      {/* Page header */}
      <div className="page-header">
        <h1 className="page-header__title">{props.heading}</h1>
        <p className="page-header__sub">
          Uppercase, lowercase, copy, clean — all in one place.
        </p>
      </div>

      {/* Editor */}
      <div className="editor-card">
        <div className="editor-toolbar">
          <button className="tool-btn" onClick={handleUpClick}>Uppercase</button>
          <button className="tool-btn" onClick={handleLoClick}>Lowercase</button>
          <button className="tool-btn" onClick={handleCopy}>Copy text</button>
          <button className="tool-btn" onClick={handleExtraSpaces}>Remove extra spaces</button>
          <button
            className="tool-btn tool-btn--danger tool-btn--spacer"
            onClick={handleClearClick}
          >
            Clear
          </button>
        </div>

        <textarea
          className="editor-textarea"
          value={text}
          onChange={handleOnChange}
          placeholder="Paste or type your text here..."
          id="myBox"
        />
      </div>

      {/* Stats */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-card__label">Words</div>
          <div className="stat-card__value">{wordCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Characters</div>
          <div className="stat-card__value">{charCount}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card__label">Read time</div>
          <div className="stat-card__value">
            {readTime}
            <span className="stat-card__unit">min</span>
          </div>
        </div>
      </div>

      {/* Preview */}
      <div className="preview-card">
        <div className="preview-card__header">
          <span className="preview-card__dot" />
          <span className="preview-card__label">Preview</span>
        </div>
        <div className="preview-card__body">
          {text
            ? text
            : <span className="preview-card__empty">Your text will appear here…</span>
          }
        </div>
      </div>
    </>
  );
}