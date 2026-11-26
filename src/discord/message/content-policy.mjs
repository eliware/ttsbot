function isAllowedMessageContent(content) {
  return Boolean(content) && content.length <= 2000;
}

export default isAllowedMessageContent;
