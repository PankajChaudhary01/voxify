import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import About from '../Pages/About'
import Contact from '../Pages/Contact';
import AssociationElection from '../Pages/Services/AssociationElection';
import HousingSocietyVoting from '../Pages/Services/Housing-society-voting';
import PoliticalVotingPlatform from '../Pages/Services/Political-voting';
import ShareholderVotingPlatform from '../Pages/Services/Shareholder-voting';
import ClubVotingPlatform from '../Pages/Services/Club-voting';
import StudentVoting from '../Pages/Services/Student-voting';
import CorporateVoting from '../Pages/Services/Corporate-voting';
import NgoVoting from '../Pages/Services/Ngo-voting';
import GovernmentElections from '../Pages/Services/Government-elections';

import LoginPage from '../Pages/Login';
import SignUpPage from '../Pages/SignUp';

import Navbar from '../Components/Navbar';
import Dashboard from '../Dashboard/Dashboard';
import Profile from '../Dashboard/Common/Profile';
import CreateElection from '../Dashboard/ElectionCommittee/CreateElection';
import ShowElections from '../Dashboard/ElectionCommittee/ShowElections';
import ApplyForElection from '../Dashboard/Candidate/ApplyForElection';
import ViewResults from '../Dashboard/Candidate/ViewResults';
import MyApplications from '../Dashboard/Candidate/MyApplications';
import ElectionGuidelines from '../Dashboard/Candidate/ElectionGuidelines';
import ManageCandidates from '../Dashboard/ElectionCommittee/ManageCandidates';
import AvailableElections from '../Dashboard/Reviewer/AvailableElections';
import Results from '../Dashboard/Reviewer/Results';
import ApplyCandidate from '../Dashboard/Reviewer/ApplyCandidate';
import ReviewHistory from '../Dashboard/Reviewer/ReviewHistory';
import ViewElections from '../Dashboard/Guest/ViewElections';
import ResultsByElection from '../Dashboard/Common/ResultsByElection';
import AddReviewer from '../Dashboard/ElectionCommittee/AddReviewer';
import AddCandidate from '../Dashboard/ElectionCommittee/AddCandidate';
import ManageReviewers from '../Dashboard/ElectionCommittee/ManageReviewers';
import Features from '../Pages/Features';
import ReviewerIDCard from '../Dashboard/Reviewer/ReviewerIDCard';
import Support from '../Dashboard/Reviewer/Support';
import CandidateCampaigns from '../Dashboard/Candidate/CandidateCampaigns';
import CandidateProfile from '../Dashboard/Candidate/CandidateProfile';
import ManageReviews from '../Dashboard/ElectionCommittee/ManageReviews'
import AIAnalytics from '../Dashboard/Common/AIAnalytics';
import AllElectionsResult from '../Dashboard/ElectionCommittee/Results';
export default function PublicRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navbar />}>
                    <Route index element={<Home />} />
                    <Route path='about' element={<About />} />
                    <Route path='login' element={<LoginPage />} />
                    <Route path='SignUp' element={<SignUpPage />} />
                    <Route path='contact' element={<Contact />} />
                    <Route path='features' element={<Features />} />
                    <Route path='services/association-election' element={<AssociationElection />} />
                    <Route path='services/housing-society-voting' element={<HousingSocietyVoting />} />
                    <Route path='services/political-voting' element={<PoliticalVotingPlatform />} />
                    <Route path='services/shareholder-voting' element={<ShareholderVotingPlatform />} />
                    <Route path='services/club-voting' element={<ClubVotingPlatform />} />
                    <Route path='services/student-voting' element={<StudentVoting />} />
                    <Route path='services/corporate-voting' element={<CorporateVoting />} />
                    <Route path='services/ngo-voting' element={<NgoVoting />} />
                    <Route path='services/government-elections' element={<GovernmentElections />} />
                    <Route path='/dashboard' element={<Dashboard />} />
                    <Route path='/profile' element={<Profile />} />
                    {/* Election committee  */}
                    <Route path='/election-committee/create-election' element={<CreateElection />} />
                    <Route path='/election-committee/show-elections' element={<ShowElections />} />
                    <Route path='/election-committee/manage-candidates' element={<ManageCandidates />} />
                    <Route path="/election-committee/add-Reviewers" element={<AddReviewer />} />
                    <Route path="election-committee/add-candidates" element={<AddCandidate />} />
                    <Route path="election-committee/Reviewers" element={<ManageReviewers />} />
                    <Route path="election-committee/reviews" element={<ManageReviews/>} />
                    <Route path="election-committee/elections" element={<AllElectionsResult/>} />
                    <Route path="AIAnalytics/:id" element={<AIAnalytics/>} />
                    {/* Candidate  */}
                    <Route path='/candidate/apply' element={<ApplyForElection />} />
                    <Route path='/candidate/results' element={<ViewResults />} />
                    <Route path='/candidate/my-applications' element={<MyApplications />} />
                    <Route path='/candidate/guidelines' element={<ElectionGuidelines />} />
                    <Route path="/candidate/campaigns" element={<CandidateCampaigns />} />
                    <Route path="/candidateProfile/:id" element={<CandidateProfile />} />
                    {/* Reviewer  */}
                    <Route path='/Reviewer/elections' element={<AvailableElections />} />
                    <Route path='/Reviewer/results' element={<Results />} />
                    <Route path='/Reviewer/apply' element={<ApplyCandidate />} />
                    <Route path='/Reviewer/history' element={<ReviewHistory />} />
                    <Route path="/ReviewerId" element={<ReviewerIDCard />} />
                    <Route path="/Reviewer/support" element={<Support />} />
                    <Route path="/results/:electionId" element={<ResultsByElection />} />
                    <Route path='/guest/elections' element={<ViewElections />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
