import { Modal } from 'antd';
import Title from 'antd/es/typography/Title';
import { tbMdlKey } from './EventsManage';
import ArtistModal from './DetailModal/ArtistModal';
import TicketModal from './DetailModal/TicketModal';
import BookingModal from './DetailModal/BookingModal';
import VenueModal from './DetailModal/VenueModal';


const TableModal = ({
    title,
    selected,
    open,
    setOpen,
    setSelected
}) => {


    // Mapping of titles to corresponding modal components
    const modalComponents = {
        [tbMdlKey.artist]: <ArtistModal dataSource={selected} />,
        [tbMdlKey.tickets]: <TicketModal dataSource={selected} />,
        [tbMdlKey.booked]: <BookingModal dataSource={selected} />,
        [tbMdlKey.venue]: <VenueModal dataSource={selected} />,
    };

    // Get the correct modal component based on the title, or null if not found
    const dataTable = modalComponents[title] || null;

    const handleClose = () => {
        setSelected(null)
        setOpen(prev => ({
            ...prev,
            open: false
        }));
    }

    return (
        <Modal
            title={<Title level={4}>{title}</Title>}
            open={open}
            destroyOnClose={true}
            onCancel={handleClose}
            footer={null}
            centered
            width={null}
        >
            {dataTable}
        </Modal>
    );
};

export default TableModal;
