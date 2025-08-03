// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract SocialMediaOracle {
    address public owner;

    struct EngagementData {
        uint likes;
        uint shares;
        uint comments;
    }

    mapping(string => EngagementData) public engagements;

    event EngagementUpdated(string platform, uint likes, uint shares, uint comments);

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function updateEngagement(
        string memory platform,
        uint likes,
        uint shares,
        uint comments
    ) public onlyOwner {
        engagements[platform] = EngagementData(likes, shares, comments);
        emit EngagementUpdated(platform, likes, shares, comments);
    }

    function getEngagement(string memory platform)
        public
        view
        returns (uint likes, uint shares, uint comments)
    {
        EngagementData memory data = engagements[platform];
        return (data.likes, data.shares, data.comments);
    }
}
