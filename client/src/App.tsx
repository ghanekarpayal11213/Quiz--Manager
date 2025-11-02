import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import HomePage from "@/pages/HomePage";
import AdminDashboard from "@/pages/AdminDashboard";
import CreateQuizPage from "@/pages/CreateQuizPage";
import ActiveSessionsPage from "@/pages/ActiveSessionsPage";
import JoinQuizPage from "@/pages/JoinQuizPage";
import QuizQuestionPage from "@/pages/QuizQuestionPage";
import QuizFeedbackPage from "@/pages/QuizFeedbackPage";
import QuizResultsPage from "@/pages/QuizResultsPage";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/admin" component={AdminDashboard} />
      <Route path="/admin/create" component={CreateQuizPage} />
      <Route path="/admin/sessions" component={ActiveSessionsPage} />
      <Route path="/quiz/join" component={JoinQuizPage} />
      <Route path="/quiz/question" component={QuizQuestionPage} />
      <Route path="/quiz/feedback" component={QuizFeedbackPage} />
      <Route path="/quiz/results" component={QuizResultsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
