import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import axios from 'axios';

export default function VoterIDCard() {
  const [sending, setSending] = useState(false);
  const voterData = JSON.parse(localStorage.getItem("loggedInUser"));
  const cardRef = useRef();

  const generatePDFBase64 = async () => {
    const element = document.getElementById('pdf-card');

    // Wait for images to load
    const images = element.querySelectorAll('img');
    const imagePromises = Array.from(images).map((img) => {
      if (!img.complete) {
        return new Promise((resolve) => {
          img.onload = img.onerror = resolve;
        });
      }
      return Promise.resolve();
    });
    await Promise.all(imagePromises);

    // Render canvas
    const canvas = await html2canvas(element, {
      useCORS: true,
      scale: 2,
    });

    if (!canvas.width || !canvas.height) {
      alert("Error: Invalid canvas size");
      return;
    }

    // Generate PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('landscape', 'mm', 'a5');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgWidth = pageWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    const xOffset = (pageWidth - imgWidth) / 2;
    const yOffset = (pageHeight - imgHeight) / 2;

    pdf.addImage(imgData, 'PNG', xOffset, yOffset, imgWidth, imgHeight);
    return pdf.output('datauristring');
  };

  const sendByEmail = async () => {
    try {
      setSending(true); // show "Sending..."
      const base64PDF = await generatePDFBase64();
      await axios.post('https://voxify-ia09.onrender.com/api/reviewers/send-Reviewerid', {
        email: voterData?.email,
        name: voterData?.fullName,
        pdfBase64: base64PDF,
      });
      alert('Voter ID sent to email successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to send email.');
    } finally {
      setSending(false); // restore button
    }
  };
  ;

  const downloadVoterID = async () => {
    const base64 = await generatePDFBase64();
    const link = document.createElement('a');
    link.href = base64;
    link.download = 'Voter-ID.pdf';
    link.click();
  };

  return (
    <div className="container my-5 text-center">
      <h3 className="mb-4">Your Digital Voter ID</h3>

      {/* On-screen card (responsive) */}
      <div
        ref={cardRef}
        className="mx-auto shadow bg-light p-3 rounded"
        style={{ maxWidth: '500px', border: '3px solid #000' }}
      >
        <div className="row align-items-center mb-2">
          <div className="col-3">
            <img
              src="https://static.vecteezy.com/system/resources/previews/002/399/634/non_2x/v-letter-logo-business-template-icon-free-vector.jpg"
              alt="logo"
              className="img-fluid rounded"
              style={{ maxWidth: '60px', height: 'auto' }}
            />
          </div>
          <div className="col-9 ">
            <h5 className="m-0">VOXIFY ELECTION COMMISSION</h5>
            <small>Government of India</small>
          </div>
        </div>

        <hr />

        <div className="row mt-3">
          <div className="col-12 col-sm-4 text-center mb-3 mb-sm-0">
            <img
              src={`https://voxify-ia09.onrender.com/uploads/Reviewers/${voterData?.image}`}
              alt="Voter"
              crossOrigin="anonymous"
              className="img-fluid rounded border border-dark"
              style={{ objectFit: 'cover', maxHeight: '200px' }}
            />
          </div>
          <div className="col-12 col-sm-8 text-start">
            <p><strong>Name:</strong> {voterData?.fullName}</p>
            <p><strong>Email:</strong> {voterData?.email}</p>
            <p><strong>Voter ID:</strong> {voterData?.id}</p>
            <p><strong>Status:</strong> <span className="text-success">Active</span></p>
          </div>
        </div>

        <div className="text-end mt-2" style={{ fontSize: '12px' }}>
          <em>Digitally Generated - Valid for Online Elections</em>
        </div>
      </div>

      {/* Offscreen card for PDF (visible to html2canvas) */}
      <div
        id="pdf-card"
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
          width: '500px',
          padding: '16px',
          border: '3px solid black',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9',
          fontFamily: 'Arial, sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <img
            src="https://static.vecteezy.com/system/resources/previews/002/399/634/non_2x/v-letter-logo-business-template-icon-free-vector.jpg"
            alt="logo"
            style={{ width: '60px', height: '60px' }}
          />
          <div>
            <h5 style={{ margin: 0 }}>VOXIFY ELECTION COMMISSION</h5>
            <small>Government of India</small>
          </div>
        </div>

        <hr />

        <div style={{ display: 'flex', marginTop: '10px' }}>
          <div style={{ width: '30%', marginRight: '20px' }}>
            <img
              src={`https://voxify-ia09.onrender.com/uploads/Reviewers/${voterData?.image}`}
              alt="Voter"
              crossOrigin="anonymous"
              style={{
                width: '100%',
                border: '2px solid #000',
                objectFit: 'cover',
              }}
            />
          </div>
          <div style={{ width: '70%' }}>
            <p><strong>Name:</strong> {voterData?.fullName}</p>
            <p><strong>Email:</strong> {voterData?.email}</p>
            <p><strong>Voter ID:</strong> {voterData?.id}</p>
            <p><strong>Status:</strong> <span style={{ color: 'green' }}>Active</span></p>
          </div>
        </div>

        <div style={{ textAlign: 'right', marginTop: '8px', fontSize: '12px' }}>
          <em>Digitally Generated - Valid for Online Elections</em>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-4 d-flex justify-content-center flex-wrap gap-2">
        <button className="btn btn-success" onClick={downloadVoterID}>
          Download as PDF
        </button>
        <button className="btn btn-primary" onClick={sendByEmail} disabled={sending}>
          {sending ? 'Sending...' : 'Send to Email'}
        </button>
      </div>
    </div>
  );
}
