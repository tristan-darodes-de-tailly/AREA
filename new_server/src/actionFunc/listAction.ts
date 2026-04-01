import { checkIsDay, checkHotTemp, checkColdTemp, checkTempest, checkSWindFasterThat, checkIsGreySky, checkStrongUV } from "./weather";
import { checkEveryHour, checkEveryday, checkEveryMonth, checkEveryYear } from "./timer";
import { notFoundDirectoryInDrive, notFoundFileInDrive, receiveGmailList } from "./google";
import { checkEURHigherThanUSD } from "./exchangeRate";

/**
 * A list of actions
 *
 */
export const listAction: any[] = [checkEveryHour, checkEveryday, checkEveryMonth, checkEveryYear,
    checkIsDay, checkHotTemp, checkColdTemp, checkTempest, checkSWindFasterThat,
    checkIsGreySky, checkStrongUV, receiveGmailList, checkEURHigherThanUSD, notFoundDirectoryInDrive,
    notFoundFileInDrive];