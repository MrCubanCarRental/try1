
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "react-router-dom";

export default function ReferAndRecharge() {
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [refLink, setRefLink] = useState("");
  const [searchParams] = useSearchParams();

  const referrer = searchParams.get("ref");

  useEffect(() => {
    if (submitted && phone) {
      const baseUrl = window.location.origin;
      setRefLink(`${baseUrl}/?ref=${phone}`);
      // TODO: Send data to Google Sheets or backend
      console.log("Submitted phone:", phone);
      console.log("Referred by:", referrer);
    }
  }, [submitted, phone, referrer]);

  const handleSubmit = () => {
    if (phone.length === 10) {
      setSubmitted(true);
    } else {
      alert("Please enter a valid 10-digit phone number");
    }
  };

  return (
    <div className="min-h-screen bg-orange-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl rounded-2xl">
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-orange-600 text-center mb-4">
            Refer & Recharge 🔁
          </h1>
          {!submitted ? (
            <>
              <p className="mb-4 text-center">
                Enter your phone number to get your referral link. Refer <b>5 friends</b> and get <b>₹100 recharge</b>!
              </p>
              <Input
                placeholder="Enter your 10-digit phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Button onClick={handleSubmit} className="w-full mt-4 bg-orange-600 text-white">
                Get Referral Link
              </Button>
            </>
          ) : (
            <>
              <p className="mb-4 text-center text-green-700">
                ✅ Your referral link:
              </p>
              <Input readOnly value={refLink} className="mb-2" />
              <Button
                className="w-full bg-orange-600 text-white"
                onClick={() => {
                  navigator.share
                    ? navigator.share({ text: "Join & get free ₹100 recharge!", url: refLink })
                    : navigator.clipboard.writeText(refLink);
                }}
              >
                Share Link
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
