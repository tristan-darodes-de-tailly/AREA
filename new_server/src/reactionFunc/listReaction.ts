import { receiveEmail, receiveJokeEmail } from "./receiveEmail";
import { receiveWhatsAppMsg } from "./receiveWhatsApp";
import { setReadGmail, addFileInDrive, deleteFileInDrive, archiveGmail, sendGmail, addDirectoryInDrive, deleteDirectoryInDrive } from "./google"
import { sendMsgAllChannelDs, sendMsgOneChannelDs, createChannelDs, deleteChannelDs, createThreadDs } from "./discord";
import { pauseSpotify, skipNextSpotify, skipPreviousSpotify, setRepeatAlbumSpotify, changeVolumeSpotify,
    playSpotify, toggleShuffleSpotify } from "./spotify";
import { addDirectoryInOneDrive, deleteDirectoryInOneDrive, createFileInOneDrive, deleteFileInOneDrive, copyFileInOneDrive, restoreItemFromRecycleBinByTitle, updateFilePermissionsInOneDrive, renameItemInOneDrive } from "./microsoft";
/**
 * A list of reactions
 *
 */
export const listReaction: any[] = [receiveEmail, receiveWhatsAppMsg, setReadGmail,
    addFileInDrive, deleteFileInDrive, archiveGmail, sendGmail, sendMsgAllChannelDs, sendMsgOneChannelDs,
    createChannelDs, deleteChannelDs, createThreadDs,
    pauseSpotify, playSpotify, skipNextSpotify, skipPreviousSpotify, setRepeatAlbumSpotify, changeVolumeSpotify,
    toggleShuffleSpotify, receiveJokeEmail, addDirectoryInDrive, deleteDirectoryInDrive, addDirectoryInOneDrive, deleteDirectoryInOneDrive,
    createFileInOneDrive, deleteFileInOneDrive, renameItemInOneDrive, copyFileInOneDrive, updateFilePermissionsInOneDrive, restoreItemFromRecycleBinByTitle];
