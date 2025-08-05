import { MdOutlineSecurity, MdOutlineStarBorder } from 'react-icons/md';
import { BsThreeDotsVertical } from 'react-icons/bs';

const AddressBar = () => {
  return (
    <div className="address-bar-container">
      <div className="address-bar-icons">
        <MdOutlineSecurity className="address-bar-icon" />
      </div>
      <input
        type="text"
        className="address-bar-input"
        placeholder="https://example.com"
        readOnly
      />
      <div className="address-bar-icons">
        <MdOutlineStarBorder className="address-bar-icon" />
      </div>
    </div>
  );
};

export default AddressBar;