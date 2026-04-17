import React, { useEffect, useState } from 'react';
import ElectionCommitteeDashboard from './ElectionCommittee/ElectionCommitteeDashboard';
import ReviewerDashboard from './Reviewer/ReviewerDashboard';
import GuestDashboard from './Guest/GuestDashboard';
import CandidateDashboard from './Candidate/CandidateDashboard';
// import axios from 'axios';

// const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://voxify-ia09.onrender.com/api';

export default function Dashboard() {
    const [role, setRole] = useState('');

    useEffect(() => {
        const storedUser = localStorage.getItem("loggedInUser");

        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            const role = parsedUser.role;
            setRole(role);
        }
    }, []);


    return (
        <div className="container mt-4">
            {/* Conditionally Render Role-Based Dashboard */}
            {role === 'electionCommittee' && <ElectionCommitteeDashboard />}
            {role === 'Reviewer' && <ReviewerDashboard />}
            {role === 'candidate' && <CandidateDashboard/>}
            {!role && <GuestDashboard />}
        </div>
    );
}
