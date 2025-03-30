import { Spin } from 'antd'

const SuspenseLoading = () => {
    return (
        <div className='w-full h-full overflow-hidden flex justify-center items-center z-50 bg-transparent'>
            <Spin size="large" />
        </div>
    )
}

export default SuspenseLoading