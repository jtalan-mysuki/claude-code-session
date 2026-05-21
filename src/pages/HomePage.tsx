import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

export function HomePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-6">
      <div className="max-w-2xl text-center">
        <div className="mb-6 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5">
          <span className="text-sm font-medium text-indigo-600">Now in beta</span>
        </div>

        <Typography
          variant="h2"
          component="h1"
          className="font-extrabold tracking-tight text-slate-900"
          sx={{ lineHeight: 1.15 }}
        >
          Welcome to{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Branch Hub
          </span>
        </Typography>

        <Typography
          variant="h6"
          component="p"
          color="text.secondary"
          className="mx-auto mt-6 max-w-lg leading-relaxed font-normal"
        >
          Your central workspace for managing, reviewing, and collaborating on branches — all in one
          place.
        </Typography>

        <Divider className="mx-auto mt-12 w-16 border-indigo-200" />

        <Typography variant="body2" color="text.disabled" className="mt-4">
          Get started by navigating to your project.
        </Typography>
      </div>
    </div>
  );
}
