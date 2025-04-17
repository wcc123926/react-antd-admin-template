import { Spin } from 'antd'

interface SuspenseLoadingProps {
    className?: string;
}

const SuspenseLoading: React.FC<SuspenseLoadingProps> = ({ className }) => {
    return (
        <div className={`w-full suspense-height flex justify-center items-center z-50 bg-transparent ${className}`}>
            <Spin size="large" />
        </div>
    )
}

export default SuspenseLoading