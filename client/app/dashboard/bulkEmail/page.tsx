"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Container,
  FormControl,
  FormControlLabel,
  FormLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
  Paper,
  InputLabel,
  CircularProgress,
  Snackbar,
  Alert,
  Chip,
  Grid,
  Divider,
  SelectChangeEvent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import SendIcon from "@mui/icons-material/Send";
import DeleteIcon from "@mui/icons-material/Delete";
import WarningIcon from "@mui/icons-material/Warning";
import { useSession } from "next-auth/react";

interface Magazine {
  _id: string;
  title: string;
  emailSubject?: string;
  emailHtmlContent?: string;
}

interface NotificationState {
  open: boolean;
  message: string;
  severity: "success" | "info" | "warning" | "error";
}

interface EmailPayload {
  mode: "test" | "production";
  magazineId: string;
  testEmails: string[];
}

const BulkEmailTrigger = () => {
  // Define a consistent API base URL
  const API_BASE_URL = "https://api.theshamanicpath.co.uk/api";

  // Email API key - Replace with your actual key or preferably load from env variable
  // This should be the base64 encoded version of your EMAIL_API_KEY
  // const EMAIL_API_KEY = "ZW1haWwta2V5LTEyMw==";
  const EMAIL_API_KEY = "c2gtZTk1NC00NGYzLTgyYjYtYmE2NjlhYjU3ZDAz";

  const { data: session } = useSession();
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [selectedMagazine, setSelectedMagazine] = useState<string>("");
  const [mode, setMode] = useState<"test" | "production">("test");
  const [testEmails, setTestEmails] = useState<string[]>(["", ""]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFetchingMagazines, setIsFetchingMagazines] =
    useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [notification, setNotification] = useState<NotificationState>({
    open: false,
    message: "",
    severity: "info",
  });
  // Add state for production confirmation dialog
  const [confirmDialogOpen, setConfirmDialogOpen] = useState<boolean>(false);

  // Helper function to get auth headers
  const getAuthHeaders = () => {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${session?.user?.token || ""}`,
      "Content-Type": "application/json",
    };

    // Add email API key for email-related endpoints
    if (EMAIL_API_KEY) {
      headers["x-email-api-key"] = EMAIL_API_KEY;
    }

    return headers;
  };

  // Enhanced magazine fetching with error handling
  useEffect(() => {
    const fetchMagazines = async () => {
      if (!session?.user?.token) {
        console.error("No session token available");
        return;
      }

      try {
        setIsFetchingMagazines(true);
        console.log("Fetching magazines from:", `${API_BASE_URL}/magazine/all`);

        const response = await axios.get(`${API_BASE_URL}/magazine/all`);

        console.log("Magazine API response:", response.data);

        // Handle different response formats
        let magazineData: Magazine[] = [];
        if (Array.isArray(response.data)) {
          magazineData = response.data;
        } else if (response.data?.data && Array.isArray(response.data.data)) {
          magazineData = response.data.data;
        } else if (
          response.data?.magazines &&
          Array.isArray(response.data.magazines)
        ) {
          magazineData = response.data.magazines;
        }

        if (magazineData.length === 0) {
          console.warn("No magazines found in response");
          setNotification({
            open: true,
            message: "No magazines found in the system",
            severity: "warning",
          });
          return;
        }

        setMagazines(magazineData);
        setSelectedMagazine(magazineData[0]?._id || "");
      } catch (error) {
        console.error("Magazine fetch error:", error);
        let errorMessage = "Failed to fetch magazines";

        if (axios.isAxiosError(error)) {
          if (error.response) {
            errorMessage = error.response.data?.message || errorMessage;
          } else if (error.request) {
            errorMessage = "No response received from server";
          }
        }

        setNotification({
          open: true,
          message: errorMessage,
          severity: "error",
        });
      } finally {
        setIsFetchingMagazines(false);
      }
    };

    fetchMagazines();
  }, [session, API_BASE_URL, EMAIL_API_KEY]);

  const handleMagazineChange = (event: SelectChangeEvent<string>) => {
    setSelectedMagazine(event.target.value);
  };

  const handleModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setMode(event.target.value as "test" | "production");
  };

  const handleTestEmailChange = (index: number, value: string) => {
    const updatedEmails = [...testEmails];
    updatedEmails[index] = value;
    setTestEmails(updatedEmails);
  };

  const addTestEmailField = () => {
    setTestEmails([...testEmails, ""]);
  };

  const removeTestEmailField = (index: number) => {
    if (testEmails.length <= 1) return;
    const updatedEmails = testEmails.filter((_, i) => i !== index);
    setTestEmails(updatedEmails);
  };

  const resetProcessingStatus = async () => {
    if (!session?.user?.token) return;

    try {
      setIsLoading(true);
      await axios.post(
        `${API_BASE_URL}/email/reset-status`, // Try different path format
        {},
        {
          headers: getAuthHeaders(),
        }
      );

      setIsProcessing(false);
      setNotification({
        open: true,
        message: "Processing status reset successfully",
        severity: "success",
      });
    } catch (error) {
      console.error("Reset status error:", error);
      setNotification({
        open: true,
        message: "Failed to reset processing status",
        severity: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  // Check if it's production mode and show dialog
  const handleSendClick = () => {
    if (mode === "production") {
      setConfirmDialogOpen(true);
    } else {
      sendBulkEmails();
    }
  };

  // Close the confirmation dialog
  const handleCloseConfirmDialog = () => {
    setConfirmDialogOpen(false);
  };

  // Handle the confirmation dialog "Yes" button
  const handleConfirmSend = () => {
    setConfirmDialogOpen(false);
    sendBulkEmails();
  };

  // Helper function to get selected magazine title
  const getSelectedMagazineTitle = () => {
    const magazine = magazines.find((m) => m._id === selectedMagazine);
    return magazine ? magazine.title : "Unknown Magazine";
  };

  const sendBulkEmails = async () => {
    if (!session?.user?.token) {
      setNotification({
        open: true,
        message: "Authentication required",
        severity: "error",
      });
      return;
    }

    // Validation
    if (!selectedMagazine) {
      setNotification({
        open: true,
        message: "Please select a magazine",
        severity: "warning",
      });
      return;
    }

    if (mode === "test") {
      const validEmails = testEmails.filter((email) => email.trim() !== "");
      if (validEmails.length === 0) {
        setNotification({
          open: true,
          message: "Please enter at least one test email",
          severity: "warning",
        });
        return;
      }

      for (const email of validEmails) {
        if (!validateEmail(email)) {
          setNotification({
            open: true,
            message: `Invalid email format: ${email}`,
            severity: "warning",
          });
          return;
        }
      }
    }

    try {
      setIsLoading(true);

      const payload: EmailPayload = {
        mode,
        magazineId: selectedMagazine,
        testEmails:
          mode === "test"
            ? testEmails.filter((email) => email.trim() !== "")
            : [],
      };

      console.log("Sending email payload:", payload);
      console.log("Using headers:", getAuthHeaders());

      // Try the singular form of 'email' instead of 'emails'
      const response = await axios.post(
        `${API_BASE_URL}/email/send-bulk-emails`,
        payload,
        {
          headers: getAuthHeaders(),
        }
      );

      console.log("Email API response:", response.data);

      setNotification({
        open: true,
        message: `Email job started successfully${
          response.data.jobId ? ` (Job ID: ${response.data.jobId})` : ""
        }`,
        severity: "success",
      });

      setIsProcessing(true);
    } catch (error) {
      console.error("Email send error:", error);

      let errorMessage = "Failed to send bulk emails";
      if (axios.isAxiosError(error)) {
        if (error.response) {
          errorMessage = error.response.data?.message || errorMessage;
          console.log("Error response data:", error.response.data);
          console.log("Error status:", error.response.status);
        } else if (error.request) {
          errorMessage = "No response received from server";
        }
      }

      setNotification({
        open: true,
        message: errorMessage,
        severity: "error",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseNotification = () => {
    setNotification({ ...notification, open: false });
  };

  if (!session) {
    return (
      <Container maxWidth="md">
        <Paper elevation={3} sx={{ p: 4, mt: 4, mb: 4 }}>
          <Typography variant="h5" align="center">
            Please log in to access this feature
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Paper elevation={3} sx={{ p: 4, mt: 4, mb: 4 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
          <EmailIcon sx={{ fontSize: 32, mr: 2, color: "primary.main" }} />
          <Typography variant="h4" component="h1">
            Email Manager
          </Typography>
        </Box>

        <Divider sx={{ mb: 3 }} />

        {isProcessing && (
          <Alert severity="info" sx={{ mb: 3 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>An email job is currently processing.</Box>
              <Button
                variant="outlined"
                size="small"
                onClick={resetProcessingStatus}
                disabled={isLoading}
              >
                Reset Status
              </Button>
            </Box>
          </Alert>
        )}

        <Grid container spacing={3}>
          {/* Magazine Selection */}
          <Grid size={12}>
            <FormControl fullWidth disabled={isLoading || isProcessing}>
              <InputLabel id="magazine-select-label">
                Select Magazine
              </InputLabel>
              <Select
                labelId="magazine-select-label"
                id="magazine-select"
                value={selectedMagazine}
                label="Select Magazine"
                onChange={handleMagazineChange}
                renderValue={(selected) => {
                  if (isFetchingMagazines) return "Loading...";
                  const selectedMag = magazines.find((m) => m._id === selected);
                  return selectedMag?.title || "Select a magazine";
                }}
              >
                {isFetchingMagazines ? (
                  <MenuItem disabled>Loading magazines...</MenuItem>
                ) : magazines.length === 0 ? (
                  <MenuItem disabled>No magazines available</MenuItem>
                ) : (
                  magazines.map((magazine) => (
                    <MenuItem key={magazine._id} value={magazine._id}>
                      {magazine.title}
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        sx={{ ml: 1 }}
                      >
                        {magazine._id.substring(0, 6)}...
                      </Typography>
                    </MenuItem>
                  ))
                )}
              </Select>
              <Box
                sx={{ display: "flex", justifyContent: "space-between", mt: 1 }}
              >
                <Typography variant="caption" color="text.secondary">
                  {magazines.length} magazine(s) available
                </Typography>
                <Button
                  size="small"
                  onClick={() =>
                    console.log("Selected Magazine ID:", selectedMagazine)
                  }
                  disabled={!selectedMagazine}
                >
                  Debug ID
                </Button>
              </Box>
            </FormControl>
          </Grid>

          {/* Mode Selection */}
          <Grid size={12}>
            <FormControl
              component="fieldset"
              disabled={isLoading || isProcessing}
            >
              <FormLabel component="legend">Email Mode</FormLabel>
              <RadioGroup row value={mode} onChange={handleModeChange}>
                <FormControlLabel
                  value="test"
                  control={<Radio />}
                  label="Test"
                />
                <FormControlLabel
                  value="production"
                  control={<Radio />}
                  label="Production"
                />
              </RadioGroup>
              {mode === "production" && (
                <Alert severity="warning" sx={{ mt: 1 }}>
                  This will send emails to ALL subscribers. Use with caution!
                </Alert>
              )}
            </FormControl>
          </Grid>

          {/* Test Email Fields */}
          {mode === "test" && (
            <Grid size={12}>
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1">
                  Test Emails
                  <Chip
                    label={`${
                      testEmails.filter((email) => email.trim() !== "").length
                    } valid`}
                    size="small"
                    color="primary"
                    sx={{ ml: 1 }}
                  />
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  These emails will receive test versions of the newsletter
                </Typography>
              </Box>

              {testEmails.map((email, index) => (
                <Box
                  key={index}
                  sx={{ display: "flex", alignItems: "center", mb: 2 }}
                >
                  <TextField
                    label={`Test Email ${index + 1}`}
                    variant="outlined"
                    type="email"
                    fullWidth
                    value={email}
                    onChange={(e) =>
                      handleTestEmailChange(index, e.target.value)
                    }
                    disabled={isLoading || isProcessing}
                    error={email.trim() !== "" && !validateEmail(email)}
                    helperText={
                      email.trim() !== "" && !validateEmail(email)
                        ? "Invalid email format"
                        : ""
                    }
                    sx={{ mr: 1 }}
                  />
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => removeTestEmailField(index)}
                    disabled={
                      isLoading || isProcessing || testEmails.length <= 1
                    }
                  >
                    <DeleteIcon />
                  </Button>
                </Box>
              ))}

              <Button
                variant="outlined"
                onClick={addTestEmailField}
                disabled={isLoading || isProcessing || testEmails.length >= 5}
                sx={{ mt: 1 }}
              >
                Add Another Email (Max 5)
              </Button>
            </Grid>
          )}

          {/* Submit Button */}
          <Grid size={12} sx={{ mt: 2 }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              endIcon={<SendIcon />}
              onClick={handleSendClick}
              disabled={
                isLoading ||
                isProcessing ||
                magazines.length === 0 ||
                !selectedMagazine ||
                (mode === "test" &&
                  testEmails.filter((e) => e.trim() !== "").length === 0)
              }
              fullWidth
              sx={{ py: 1.5 }}
            >
              {isLoading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                `Send ${
                  mode === "production" ? "to All Subscribers" : "Test Emails"
                }`
              )}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Production Confirmation Dialog */}
      <Dialog open={confirmDialogOpen} onClose={handleCloseConfirmDialog}>
        <DialogTitle sx={{ display: "flex", alignItems: "center" }}>
          <WarningIcon color="warning" sx={{ mr: 1 }} />
          Confirm Production Email Send
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mb: 2 }}>
            You are about to send emails to <strong>ALL SUBSCRIBERS</strong> for
            the magazine:
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 2 }}>
            {getSelectedMagazineTitle()}
          </Typography>
          <Box sx={{ mb: 2 }}>
            This action cannot be undone. Are you absolutely sure you want to
            proceed?
          </Box>
          <Typography variant="caption" color="error">
            Note: Email delivery may take several minutes to complete once
            started.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseConfirmDialog} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleConfirmSend}
            color="error"
            variant="contained"
            autoFocus
            startIcon={<SendIcon />}
          >
            Yes, Send to All Subscribers
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={notification.open}
        autoHideDuration={6000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseNotification}
          severity={notification.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default BulkEmailTrigger;
