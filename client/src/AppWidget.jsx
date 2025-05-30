import './App.css'
import Widget from "./components/ChatBot/Widget.jsx";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {Route, Routes} from "react-router-dom";
import Faq from "./components/ChatBot/Faq/Faq.jsx";
import Resources from "./components/ChatBot/Resources/Resources.jsx";
import FaqDesc from "./components/ChatBot/Faq/faqDesc.jsx";


function App() {
    const queryClient = new QueryClient();

    return (
        <QueryClientProvider client={queryClient}>
            <Routes>
                <Route path="/" element={<Widget/>}>
                    <Route path="faq">
                        <Route index element={<Faq/>}/>
                        <Route path=":id" element={<FaqDesc/>}/>
                    </Route>
                    <Route path="resources">
                        <Route index element={<Resources/>}/>
                        <Route path=":id" element={<Resources/>}/>
                    </Route>
                </Route>
            </Routes>
        </QueryClientProvider>
    )
}

export default App;

