"""Entry point for the installer exe.

Exits with the integer return code from mqtt_monitor.installer_gui.main so
the exe works cleanly both silent (CLI-driven) and interactive (Tk GUI).
"""
import sys

def main():
    try:
        from mqtt_monitor.installer_gui import main as wizard_main
        rc = wizard_main()
        sys.exit(int(rc) if isinstance(rc, int) else 0)
    except SystemExit:
        raise
    except Exception as e:
        # Only pop a messagebox when we're GUI-capable — silent installs
        # should fail with a stderr message, not a popup that blocks automation.
        silent = any(arg.startswith(('--ha-host', '--token', '--fleet-key', '--no-gui')) for arg in sys.argv[1:])
        if silent:
            print(f"{type(e).__name__}: {e}", file=sys.stderr)
            sys.exit(3)
        try:
            import tkinter.messagebox as mb
            mb.showerror("Installer Error", f"{type(e).__name__}: {e}")
        except Exception:
            import traceback
            traceback.print_exc()
            input("Press Enter to close...")
        sys.exit(3)

if __name__ == "__main__":
    main()
