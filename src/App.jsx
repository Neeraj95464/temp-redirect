import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import SafetagWebsite from "./page/SafetagWebsite";

function App() {
  return (
    <Router>
      <Routes>
        {/* <Route path="/partners" element={<PartnerList />} /> */}
        <Route path="/" element={<SafetagWebsite />} />
      </Routes>
    </Router>
  );
}

export default App;
