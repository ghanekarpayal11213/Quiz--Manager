import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-display text-xl font-bold text-primary mb-3">QuizLive</h3>
            <p className="text-sm text-muted-foreground">
              Create and participate in real-time interactive quizzes with instant feedback.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/quiz/join" className="hover:text-foreground transition-colors">Join Quiz</a></li>
              <li><a href="/admin" className="hover:text-foreground transition-colors">Admin Dashboard</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">How It Works</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">Support</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-3">Features</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Real-time Results</li>
              <li>Live Leaderboards</li>
              <li>Easy Quiz Creation</li>
              <li>Analytics Dashboard</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} QuizLive. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500 fill-current" /> for education
          </p>
        </div>
      </div>
    </footer>
  );
}
