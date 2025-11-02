import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

interface ParticipantCardProps {
  name: string;
  status: "waiting" | "answered" | "correct" | "incorrect";
  score?: number;
  answer?: string;
}

export function ParticipantCard({
  name,
  status,
  score = 0,
  answer,
}: ParticipantCardProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getStatusIcon = () => {
    switch (status) {
      case "correct":
        return <CheckCircle2 className="h-4 w-4 text-green-600" />;
      case "incorrect":
        return <XCircle className="h-4 w-4 text-red-600" />;
      case "waiting":
        return <Clock className="h-4 w-4 text-muted-foreground" />;
      default:
        return null;
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case "answered":
        return <Badge variant="secondary">Answered</Badge>;
      case "correct":
        return <Badge className="bg-green-600 hover:bg-green-700">Correct</Badge>;
      case "incorrect":
        return <Badge variant="destructive">Incorrect</Badge>;
      case "waiting":
        return <Badge variant="outline">Waiting</Badge>;
    }
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback>{getInitials(name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium truncate" data-testid={`text-participant-${name}`}>{name}</p>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm text-muted-foreground" data-testid={`text-score-${name}`}>
                Score: {score}
              </span>
              {answer && (
                <span className="text-sm text-muted-foreground">• {answer}</span>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            {getStatusBadge()}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
