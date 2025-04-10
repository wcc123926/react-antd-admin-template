import { Spin } from 'antd'

interface SuspenseLoadingProps {
    className?: string;
}

const SuspenseLoading: React.FC<SuspenseLoadingProps> = ({ className }) => {
    return (
        <div className={`w-full min-w-14 h-full flex justify-center items-center z-50 bg-transparent ${className}`}>
            <Spin size="large" />
        </div>
    )
}

export default SuspenseLoading