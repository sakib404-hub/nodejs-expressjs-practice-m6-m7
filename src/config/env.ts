import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), '.env')
});

const config = {
    hide : 'anything that i want to hide',
    portNumber : process.env.PORT || 5000
}

export default config;