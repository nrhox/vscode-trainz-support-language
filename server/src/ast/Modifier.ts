export enum Modifier {
  Public,
  Thread,
  Native,
  Static,
  Final,
}

export namespace Modifier {
  export function fromText(text: string): Modifier {
    switch (text) {
      case "public":
        return Modifier.Public;
      case "thread":
        return Modifier.Thread;
      case "native":
        return Modifier.Native;
      case "static":
        return Modifier.Static;
      case "final":
        return Modifier.Final;
      default:
        throw new Error(`Unknown modifier '${text}'`);
    }

  }
}
