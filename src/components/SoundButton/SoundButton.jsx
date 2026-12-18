import { GoUnmute, GoMute } from "react-icons/go";
import { useContext } from "react";
import { SoundContext } from "@/contexts/sound/SoundProvider";

import styles from "./SoundButton.module.css";

export default function SoundButton() {
  const { isSoundOn, soundToggler } = useContext(SoundContext);

  return (
    <button onClick={soundToggler} className={styles.soundButton}>
      {isSoundOn ? (
        <GoUnmute size={26} color={`var(--color-success)`} />
      ) : (
        <GoMute size={26} />
      )}
    </button>
  );
}
