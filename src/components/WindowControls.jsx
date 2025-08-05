import { RxCross2 } from 'react-icons/rx';
import { IoCopyOutline } from 'react-icons/io5';
import { MdOutlineMinimize } from 'react-icons/md';

const WindowControls = () => {
  return (
    <div className="window-controls">
      <span className="control-button minimize"><MdOutlineMinimize /></span>
      <span className="control-button maximize"><IoCopyOutline /></span>
      <span className="control-button close"><RxCross2 /></span>
    </div>
  );
};

export default WindowControls;