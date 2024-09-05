import { theme } from "antd";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";


const modules = {
    toolbar: [
        [{ header: [1, 2, false] }],
        ["bold", "italic", "underline", "strike", "blockquote"],
        [{ list: "ordered" }, { list: "bullet" }, { indent: "-1" }, { indent: "+1" }],
        ["link"],
        ["clean"],
    ],
};

const formats = ["header", "bold", "italic", "underline", "strike", "blockquote", "list", "bullet", "indent", "link"];

const Editor = ({ placeholder, className, ...rest }) => {

    const {
        token: { colorBorder, colorText, colorBgContainer, borderRadiusLG }
    } = theme.useToken();

    return (
        <>
            <ReactQuill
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