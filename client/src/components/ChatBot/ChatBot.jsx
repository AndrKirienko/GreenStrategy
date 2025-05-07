import React from 'react';
import { IoChatbubblesSharp } from 'react-icons/io5';
import styles from './ChatBot.module.sass';
function ChatBot () {
  return (
    <btn className={styles.chatBotBtn}>
      <IoChatbubblesSharp className={styles.chatBotIcon} />
    </btn>
  );
}

export default ChatBot;
