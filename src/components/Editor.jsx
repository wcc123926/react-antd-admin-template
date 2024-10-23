import { theme } from "antd";
import { useRef } from "react";
import ReactQuill from 'react-quill-new';
import "react-quill/dist/quill.snow.css";


const modules = {
    toolbar: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        [{ align: [] }],
        ['link'],
        [{ color: [] }],
        ['clean'],
    ],
};

const formats = [
    'header',
    'bold', 'italic', 'underline',
    'list', 'bullet',
    'align',
    'link', 'image',
    'color',
];

const Editor = ({ placeholder, className, ...rest }) => {

    const quillRef = useRef(null);

    const {
        token: { colorBorder, colorText, colorBgContainer, borderRadiusLG }
    } = theme.useToken();

    return (
        <>
            <ReactQuill
                ref={quillRef}
                style={{
                    borderColor: colorBorder,
                    color: colorText,
                    backgroundColor: colorBgContainer,
                    borderRadius: borderRadiusLG,
                }}
                className={`${className}`}
                placeholder={placeholder}
                modules={modules}
                formats={formats}
                {...rest}
            />
        </>
    );
};

export default Editor;