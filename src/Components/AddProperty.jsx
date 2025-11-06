import React, { useCallback, useState, useEffect } from "react";
import "../ComponentCss/AddProperty.css";
import { useDropzone } from "react-dropzone";
import Select from "react-select";
import { AiOutlineSearch, AiOutlineBell } from "react-icons/ai";
import { IoMoonOutline, IoBedOutline , IoCloudUploadOutline } from "react-icons/io5";
import { IoMdExpand } from "react-icons/io";
import { FiSettings } from "react-icons/fi";
import { PiBathtubLight, PiArrowSquareOutThin } from "react-icons/pi";
import { BsChevronDoubleUp, BsCoin } from "react-icons/bs";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import img1 from "../assets/addProperty-1.jpg";
import img2 from "../assets/addProperty-3.png";


function AddProperty() {
const [files, setFiles] = useState([]);

const onDrop = useCallback((acceptedFiles) => {
  const mapped = acceptedFiles.map((file) => {
    const id = `${file.name}-${file.size}-${file.lastModified}`; 
    return {
      id,
      file,                 
      name: file.name,
      size: file.size,
      type: file.type,
      preview: URL.createObjectURL(file), 
    };
  });
  setFiles((prev) => [...prev, ...mapped]);
}, []);
const { getRootProps, getInputProps, isDragActive } = useDropzone({
  onDrop,
  accept: { "image/*": [] },
  multiple: true,
});
const removeFile = (id) => {
  setFiles((prev) => {
    const removed = prev.find((f) => f.id === id);
    if (removed) {
      URL.revokeObjectURL(removed.preview);
    }
    return prev.filter((f) => f.id !== id);
  });
};
useEffect(() => {
  return () => {
    files.forEach((f) => {
      try {
        URL.revokeObjectURL(f.preview);
      } catch (e) {
      }
    });
  };
}, [files]);

  return (
   <>
    {/* Navbar */}
         <nav className="navbar">
           <form action="/search">
             <div className="search-container hide-on-mobile">
               <AiOutlineSearch className="search-icon" />
               <input type="text" placeholder="Search..." className="search-box" />
             </div>
           </form>
   
           <div className="nav-icons">
             <IoMoonOutline className="icon" />
             <IoMdExpand className="icon hide-on-mobile" />
             <div className="notification icon">
               <AiOutlineBell  />
               <span className="badge">3</span>
             </div>
             <FiSettings className="icon hide-on-mobile"  />
             <img
               src={img2}
               alt="profile"
               className="rounded-circle icon"
             />
           </div>
         </nav>
         {/* Main section */}
         <div className="container-fluid">
          {/* top text  */}
<div className="top-title"> <h3>Add Property</h3>
<p className="top-text"> Real estate <MdOutlineKeyboardArrowRight className="icon" /> Add Property</p>
         </div>
{/* Left and right columns */}
 {/* Main container */}
      <div className="cols-container">
        {/* Left column */}
          <div className="left-card">
           <div className="card-img"> <img src={img1} alt="Property-Image" />
             <span className="tag">For Rent</span> </div>
            <div className="card-details">
              <div className="md-text">
                Dvilla Residences Batu
                <span className="sm-text">
                   (Residences)
                  <br />
                  4604, Phill Lane Kiowa U.S.A
                </span>
              </div>
              <h3>
                Price: <br /> <span className="sm-text">$8,930.00</span>
              </h3>
              <div className="tags">
                <span className="t-1">
                  <IoBedOutline /> 5 Beds
                </span>
                <span className="t-2">
                  <PiBathtubLight /> 4 Bath
                </span>
                <span className="t-3">
                  <PiArrowSquareOutThin /> 1400ft
                </span>
                <span className="t-4">
                  <BsChevronDoubleUp /> 3 Floor
                </span>
              </div>
              <div className="buttons">
                <button className="add-btn">Add Property</button>
                <button className="cancel-btn">Cancel</button>
              </div>
            </div>
          </div>
        {/* left column end */}

{/* right column */}
 <div className="right-col">
<div className="upload-container">
  <h3>Add Property Photo</h3>

  <div {...getRootProps({ className: "upload-box" })}>
    <input {...getInputProps()} />
    <IoCloudUploadOutline className="upload-icon" />
    {isDragActive ? (
      <h3>Drop your images here...</h3>
    ) : (
      <h3>
        Drop your images here, or <span>click to browse</span>
      </h3>
    )}
    <span>
      1600 x 1200 (4:3) recommended. PNG, JPG and GIF files are allowed
    </span>
  </div>

  {files.length > 0 && (
    <div>
      {files.map((file) => (
        <div key={file.id} className="preview-item">
          <img src={file.preview} alt={file.name} className="preview-thumb" />
          <div className="preview-info">
            <p>{file.name}</p>
            <p>{(file.size / 1024).toFixed(1)} KB</p>
          </div>
          <button onClick={() => removeFile(file.id)} className="delete-btn">
            Delete
          </button>
        </div>
      ))}
    </div>
  )}
</div>
 <div className="info-container">
      <h3>Property Information</h3>

      {/* first row */}
      <div className="s-2c">
        <div className="field">
          <label htmlFor="propertyName">Property Name</label>
          <input
            type="text"
            id="propertyName"
            name="propertyName"
            placeholder="Enter property name"
          />
        </div>

        <div className="field">
          <label htmlFor="propertyCategory">Property Category</label>
          <select id="propertyCategory" name="propertyCategory">
            <option value="">Choose category</option>
            <option value="apartment">Apartment</option>
            <option value="bungalow">Bungalow</option>
            <option value="penthouse">Penthouse</option>
            <option value="residencies">Residencies</option>
            <option value="villas">Villas</option>
          </select>
        </div>
      </div>

      {/* second row */}
      <div className="s-3c">
        <div className="field">
          <label htmlFor="price">Price</label>
          <div className="icon-container">
            <span className="field-icon">
              <BsCoin />
            </span>
            <input type="number" id="price" name="price" placeholder=" " />
          </div>
        </div>

        <div className="field">
          <label htmlFor="propertyFor">Property For</label>
          <select id="propertyFor" name="propertyFor">
            <option >Choose option</option>
            <option value="rent">Rent</option>
            <option value="sale">Sale</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="bedroom">Bedroom</label>
          <div className="icon-container">
            <span className="field-icon">
              <IoBedOutline />
            </span>
            <input type="number" id="bedroom" name="bedroom" placeholder=" " />
          </div>
        </div>
      </div>

      {/* third row */}
      <div className="s-3c">
        <div className="field">
          <label htmlFor="bathroom">Bathroom</label>
          <div className="icon-container">
            <span className="field-icon">
              <PiBathtubLight />
            </span>
            <input
              type="number"
              id="bathroom"
              name="bathroom"
              placeholder=" "
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="area">Area (sqft)</label>
          <div className="icon-container">
            <span className="field-icon">
              <PiArrowSquareOutThin />
            </span>
            <input type="number" id="area" name="area" placeholder=" " />
          </div>
        </div>

        <div className="field">
          <label htmlFor="floors">Floors</label>
          <div className="icon-container">
            <span className="field-icon">
              <BsChevronDoubleUp />
            </span>
            <input type="number" id="floors" name="floors" placeholder=" " />
          </div>
        </div>
      </div>

      {/* fourth row */}
      <div className="s-1c">
        <div className="field field-full">
          <label htmlFor="address">Property Address</label>
          <textarea id="address" name="address" placeholder="Enter address" />
        </div>
      </div>

      {/* fifth row */}
      <div className="s-3c">
        <div className="field">
          <label htmlFor="price2">Price ($)</label>
          <input
            type="number"
            id="price2"
            name="price2"
            placeholder="Enter price"
          />
        </div>

      <div class="field">
  <label for="city">City</label>
  <select id="city" name="city">
    <option value="" disabled selected>Choose a city</option>
    <option value="karachi">Karachi</option>
    <option value="lahore">Lahore</option>
    <option value="islamabad">Islamabad</option>
  </select>
</div>


        <div className="field">
          <label htmlFor="country">Country</label>
          <select id="country" name="country">
            <option value="">Choose a country</option>
            <option value="pakistan">Pakistan</option>
            <option value="uae">UAE</option>
            <option value="usa">USA</option>
          </select>
        </div>
      </div>
    </div>
    
    
<div className="end-btn">

                <button type="submit" className="add-btn">Add Property</button>
                <button type="submit" className="cancel-btn">Cancel</button>
            
</div>
 </div>
  </div>
         </div>
   </>
  )
}

export default AddProperty