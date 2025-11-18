import { Command } from "commander";
import { registerCommands } from "./commands/index.js";

const plugin = {
  name: "plugin-boilerplate",
  version: "0.1.0",
  install(cli: Command) {
    let toolsCmd = cli.commands.find(cmd => cmd.name() === "tools");
    if (!toolsCmd) toolsCmd = cli.command("tools");

    let cmd = toolsCmd.commands.find(cmd => cmd.name() === "plugin-boilerplate");
    if (!cmd) cmd = toolsCmd.command("plugin-boilerplate");

    registerCommands(cmd, { prefix: "", plugin: "plugin-boilerplate" });
  },
};

export default plugin;
