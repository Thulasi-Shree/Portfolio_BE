import app from "./app.js";
import { PORT } from "./config/env.js";

const port = PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
