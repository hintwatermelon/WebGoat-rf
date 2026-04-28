webgoat.customjs.simpleXXE = function () {
    var commentInput = $("#commentInputSimple").val();
    var xml = '<?xml version="1.0"?>' +
        '<comment>' +
        '  <text>' + commentInput + '</text>' +
        '</comment>';
    return xml;
}

webgoat.customjs.simpleXXECallback = function() {
    $("#commentInputSimple").val('');
    getComments('#commentsListSimple');
}

$(document).ready(function () {
    getComments('#commentsListSimple');
});

//// Content-type

webgoat.customjs.contentTypeXXE = function() {
    var commentInput = $("#commentInputContentType").val();
    return JSON.stringify({text: commentInput});
}

webgoat.customjs.contentTypeXXECallback = function() {
    $("#commentInputContentType").val('');
    getComments('#commentsListContentType');
}

$(document).ready(function () {
    getComments('#commentsListContentType');
});


//// Blind

webgoat.customjs.blindXXE = function() {
    var commentInput = $("#commentInputBlind").val();
    var xml = '<?xml version="1.0"?>' +
        '<comment>' +
        '  <text>' + commentInput + '</text>' +
        '</comment>';
    return xml;
}

webgoat.customjs.blindXXECallback = function() {
    $("#commentInputBlind").val('');
    getComments('#commentsListBlind');
}

$(document).ready(function () {
    getComments('#commentsListBlind');
});



function getComments(field) {
    $.get("xxe/comments", function (result, status) {
        $(field).empty();
        for (var i = 0; i < result.length; i++) {
            var comment = $('<li>', { class: 'comment' });
            var pullLeft = $('<div>', { class: 'pull-left' });
            var avatar = $('<img>', { class: 'avatar', src: 'images/avatar1.png', alt: 'avatar' });
            var commentBody = $('<div>', { class: 'comment-body' });
            var commentHeading = $('<div>', { class: 'comment-heading' });
            var user = $('<h4>', { class: 'user' }).text(result[i].user);
            var time = $('<h5>', { class: 'time' }).text(result[i].dateTime);
            var text = $('<p>').text(result[i].text);

            pullLeft.append(avatar);
            commentHeading.append(user, time);
            commentBody.append(commentHeading, text);
            comment.append(pullLeft, commentBody);
            $(field).append(comment);
        }

    });
}
